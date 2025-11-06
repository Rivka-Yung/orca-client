// import React, { useEffect } from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import LanguageSwitcher from '@components/ui/LanguageSwitcher';
// import DashboardGrid from '@modules/pages/DashboardGrid';
// import CreateOrderPage from '@modules/pages/CreateOrderPage';
// import SkipperDashboard from '@modules/features/SkipperDashboard/SkipperDashboard';
// import SailDetails from '@modules/pages/SailDetails';
// import { fetchMetadata } from './store/slices/metadata/metadataSlice';
// import { useAppDispatch, useAppSelector } from './store/reduxHooks';



// const App: React.FC = () => {

//   const dispatch = useAppDispatch();

//   useEffect(() => {
//     dispatch(fetchMetadata());
//   }, [dispatch]);


//   return (

//     <>
//       <LanguageSwitcher />

//       <Router>
//         <Routes>
//           <Route path="/" element={<DashboardGrid />} />
//           <Route path="/order" element={<CreateOrderPage />} />
//           <Route path="/dashboard" element={<SkipperDashboard />} />
//           {/* <Route path="/sailDetails" element={<SailDetails />} /> */}
//           {/* <Route path="/sailDetails" element={<SailDetails />} /> */}
//            <Route path="/sailDetails/:id" element={<SailDetails />} />
//              <Route path="/dashboard-skipper" element={<SkipperDashboard />} />
//         </Routes>
//       </Router>
//     </>
//   );
// };

// export default App;

import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import DashboardGrid from "@modules/pages/DashboardGrid";
import CreateOrderPage from "@modules/pages/CreateOrderPage";


import SkipperDashboard from '@modules/features/SkipperDashboard/SkipperDashboard';
import { fetchMetadata } from "./store/slices/metadata/metadataSlice";
import { useAppDispatch, useAppSelector } from "./store/reduxHooks";
import SailDetails from "@modules/pages/SailDetails";
import Registration from "@modules/pages/RegistrationScreen";
import Login from "@modules/pages/LoginScreen";
import { setUser } from "./store/slices/userSlice";
import ProtectedRoute from "@components/ProtectedRoute";
import Unauthorized from "@modules/pages/Unauthorized";
import Header from "@components/Header/Header";
import Sailings from "@modules/pages/Sailings";
import Skippers from "@modules/pages/Skippers";
import Settings from "@modules/pages/Settings";
import UserProfile from "@modules/pages/UserProfile";


const App: React.FC = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user);
  // ניתוב אוטומטי לאחר התחברות
  // (אם תרצה, אפשר להוסיף כאן useEffect עם useNavigate)

  useEffect(() => {
    try {
      dispatch(fetchMetadata());
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        const userData = JSON.parse(storedUser);

        // בדיקת תקינות הטוכן (JWT decode)
        if (userData.token) {
          try {
            const payload = JSON.parse(atob(userData.token.split('.')[1]));
            const currentTime = Date.now() / 1000;

            if (payload.exp && payload.exp < currentTime) {
              // הטוכן פג תוקף
              console.log('Token expired, clearing user data');
              localStorage.removeItem("user");
              return;
            }
          } catch (tokenError) {
            console.warn('Invalid token format:', tokenError);
            localStorage.removeItem("user");
            return;
          }
        }

        dispatch(setUser(userData));
      }
    } catch (error) {
      console.error('Error loading user from localStorage:', error);
      localStorage.removeItem("user");
    }
  }, [dispatch]);

  return (
    <Router>
      <Header />
      <Routes>
        {/* דפי התחברות והרשמה */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Registration />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* דשבורד מנהל - רק למנהלים */}
        <Route element={<ProtectedRoute requiredRole="manager" />}>
          <Route path="/dashboard-manager" element={<DashboardGrid />} />
          <Route path="/sailings" element={<Sailings />} />
          <Route path="/new-order" element={<CreateOrderPage />} />
          <Route path="/skippers" element={<Skippers />} />
          {/* <Route path="/dashboard-skipper" element={<SkipperDashboard />} /> */}

        </Route>

        {/* דשבורד סקיפר - רק לסקיפרים */}
        <Route element={<ProtectedRoute requiredRole="skipper" />}>
          <Route path="/dashboard-skipper" element={<SkipperDashboard />} />
        </Route>

        {/* דף הגדרות ופרופיל - לשני התפקידים */}
        <Route element={<ProtectedRoute />}>
          <Route path="/profile" element={<UserProfile />} />
          <Route path="/settings" element={<Settings />} />
          {/* <Route path="/sailDetails" element={<SailDetails />} /> */}
          <Route path="/sailDetails/:id" element={<SailDetails />} />
        </Route>

        {/* ניתוב דשבורד כללי - מפנה לפי תפקיד */}
        <Route path="/dashboard" element={
          user
            ? (user.userType === 1
              ? <Navigate to="/dashboard-manager" replace />
              : <Navigate to="/dashboard-skipper" replace />)
            : <Navigate to="/login" replace />
        } />

        {/* ברירת מחדל: ניתוב לפי תפקיד */}
        <Route path="/" element={
          user
            ? (user.userType === 1
              ? <Navigate to="/dashboard-manager" replace />
              : <Navigate to="/dashboard-skipper" replace />)
            : <Navigate to="/login" replace />
        } />

        {/* דף 404 */}
        <Route path="*" element={<div style={{ textAlign: 'center', marginTop: '80px' }}>דף לא נמצא</div>} />
      </Routes>
    </Router>
  );
};

export default App;

