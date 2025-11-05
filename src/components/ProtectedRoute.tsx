import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '../store/reduxHooks';

interface ProtectedRouteProps {
  requiredRole?: 'skipper' | 'manager';
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ requiredRole }) => {
  const user = useAppSelector((state) => state.user);

  if (!user) {
    // לא מחובר
    return <Navigate to="/login" replace />;
  }

  // בדיקת הרשאה לפי תפקיד
  // if (requiredRole) {
  //   if (
  //     (requiredRole === 'skipper' && user.userType !== 2) ||
  //     (requiredRole === 'manager' && user.userType !== 1)
  //   ) {
  //     return <Navigate to="/unauthorized" replace />;
  //   }
  // }

  if (requiredRole) {
   
    if (requiredRole === 'skipper') {
      if (user.userType !== 1 && user.userType !== 2) {
        return <Navigate to="/unauthorized" replace />;
      }
    }
    
    else if (requiredRole === 'manager') {
      if (user.userType !== 1) {
        return <Navigate to="/unauthorized" replace />;
      }
    }
  }
  return <Outlet />;
};

export default ProtectedRoute;
