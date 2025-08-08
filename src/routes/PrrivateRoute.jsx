import React, { use } from 'react';
import { AuthContext } from '../context/AuthContext/AuthContext';
import { Navigate, useLocation } from 'react-router';

const PrrivateRoute = ({children}) => {
    const {user, loading} = use(AuthContext)
    const location = useLocation()

    if(loading){
        return <span className="loading loading-spinner loading-xl"></span>
    }

    if(!user) {
       return <Navigate to="/signIn" state={{ from: location }} replace>
</Navigate>
    }
    return children
};

export default PrrivateRoute;