import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../provider/AuthContexts';
import Swal from 'sweetalert2';

const SignIn = () => {
    const { signInUser, signInWithGoogle } = useContext(AuthContext);
    const [err, setErr] = useState('');
    const location = useLocation();
    const navigate = useNavigate();

    const from = location.state?.from?.pathname || "/";

    const handleSignIn = e => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;

        setErr('');

        signInUser(email, password)
            .then(res => {
                Swal.fire({
                    position: "center",
                    icon: "success",
                    title: `Welcome back ${res.user.displayName || res.user.email}!`,
                    showConfirmButton: false,
                    timer: 1500
                });

                if (typeof from === "string" && from.startsWith("/")) {
                    navigate(from, { replace: true });
                } else {
                    navigate("/", { replace: true });
                }

            })
            .catch(error => {
                setErr(`${error.code}: ${error.message}`);
            });
    };

    const handleSignInGoogle = () => {
        signInWithGoogle()
            .then(res => {
                Swal.fire({
                    position: "center",
                    icon: "success",
                    title: `Welcome back ${res.user.displayName || res.user.email}!`,
                    showConfirmButton: false,
                    timer: 1500
                });

                if (typeof from === "string" && from.startsWith("/")) {
                    navigate(from, { replace: true });
                } else {
                    navigate("/", { replace: true });
                }
            })
            .catch(error => {
                setErr(`${error.code}: ${error.message}`);
            });
    };

    return (
        <div className="flex items-center justify-center text-center">
            <form onSubmit={handleSignIn} className="flex flex-col w-full max-w-lg p-6 lg:p-12 rounded shadow-lg">
                <h1 className='text-4xl font-bold'>Sign In</h1>
                <label htmlFor="email" className="self-start text-xs font-semibold">Email</label>
                <input id="email" type="email" name='email' className="flex items-center h-12 px-4 mt-2 rounded focus:outline-none focus:ring-2 border-1 border-[#00A63E]" />
                <label htmlFor="password" className="self-start mt-3 text-xs font-semibold">Password</label>
                <input id="password" type="password" name='password' className="flex items-center h-12 px-4 mt-2 rounded focus:outline-none focus:ring-2 border-1 border-[#00A63E]" />
                <button type="submit" className="cursor-pointer w-full bg-clrPrimary flex items-center justify-center h-12 px-6 mt-8 text-sm font-semibold rounded">Sign In</button>
                {err && <p className='text-red-500'>{err}</p>}
                {/* Social login */}
                <div className="flex items-center pt-4 space-x-1">
                    <div className="flex-1 h-px sm:w-16"></div>
                    <p className="px-3 text-sm">Login with social accounts</p>
                    <div className="flex-1 h-px sm:w-16"></div>
                </div>
                <div className="flex justify-center space-x-4">
                    <button onClick={handleSignInGoogle} className="cursor-pointer w-full bg-clrPrimary flex gap-2 items-center justify-center h-12 px-6 mt-8 text-sm font-semibold rounded">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="w-5 h-5 fill-current">
                            <path d="M16.318 13.714v5.484h9.078c-0.37 2.354-2.745 6.901-9.078 6.901-5.458 0-9.917-4.521-9.917-10.099s4.458-10.099 9.917-10.099c3.109 0 5.193 1.318 6.38 2.464l4.339-4.182c-2.786-2.599-6.396-4.182-10.719-4.182-8.844 0-16 7.151-16 16s7.156 16 16 16c9.234 0 15.365-6.49 15.365-15.635 0-1.052-0.115-1.854-0.255-2.651z"></path>
                        </svg>
                        <p>Login with Google</p>
                    </button>
                </div>
                {/* End Social login */}
                <div className="flex justify-center mt-6 space-x-2 text-xs">
                    <span className="">Don't have an account?</span>
                    <Link to="/signup" className="clrPrimary">Sign Up</Link>
                </div>
            </form>
        </div>
    );
};

export default SignIn;