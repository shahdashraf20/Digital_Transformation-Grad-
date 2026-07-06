import React from 'react';
import { Navigate } from 'react-router';
import { getAuth, getIsVerified } from '../Utils';

const VerifyGuard = ({children,to}) => {
   const email=getAuth()
   const isVerified=getIsVerified()
   if(email === undefined || !isVerified)
   {
    return <Navigate to={to}/>
   }
   else {
    return children
   }
};

export default VerifyGuard;