import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthContext } from './AuthContexts';
import Loader from '../components/Loader/Loader';

const PrivateRoute = ({ children }) => {
    const { user, loading } = useContext(AuthContext);
    const location = useLocation();

    if (loading) {
        return <Loader />;
    }

    if (user && user.email) {
        return children;
    }

    // Pass the current location as state to the sign-in page
    // return <Navigate to="/signin" state={{ from: location }} replace />;
    return <Navigate state={location.pathname} to="/signin"></Navigate>;
};

export default PrivateRoute;