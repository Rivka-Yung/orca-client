import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LanguageSwitcher from '@components/ui/LanguageSwitcher';
import DashboardGrid from '@modules/pages/DashboardGrid';
import CreateOrderPage from '@modules/pages/CreateOrderPage';
import SkipperDashboard from '@modules/features/SkipperDashboard/SkipperDashboard';
import SailDetails from '@modules/pages/SailDetails';
import { fetchMetadata } from './store/slices/metadata/metadataSlice';
import { useAppDispatch, useAppSelector } from './store/reduxHooks';



const App: React.FC = () => {

  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchMetadata());
  }, [dispatch]);


  return (

    <>
      <LanguageSwitcher />

      <Router>
        <Routes>
          <Route path="/" element={<DashboardGrid />} />
          <Route path="/order" element={<CreateOrderPage />} />
          <Route path="/dashboard" element={<SkipperDashboard />} />
          <Route path="/sailDetails" element={<SailDetails />} />
        </Routes>
      </Router>
    </>
  );
};

export default App;

