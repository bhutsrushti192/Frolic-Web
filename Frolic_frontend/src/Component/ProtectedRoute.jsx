import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthProvider';

function ProtectedRoute({children}) {
    const navigate = useNavigate();
       const {loading,isAuthenticated} = useAuth();
       useEffect(()=>{
          if(!loading && !isAuthenticated){
              navigate("/login")
          }
       },[loading])

  return children
}

export default ProtectedRoute