import React from 'react';
import { AuthContext } from './AuthContexts';
import { Navigate, useLocation } from 'react-router';
import Loader from '../components/Loader/Loader';
import { use } from 'react';

const PrivateRoute = ({ children }) => {
    const { user, loading } = use(AuthContext);
    const location = useLocation();

    if (loading) {
        return <Loader />;
    }

    if (user && user?.email) {
        return children;
    }

    return <Navigate to="/signin" state={{ from: location }} replace />;
};

export default PrivateRoute;