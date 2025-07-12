import SkipperDashboard from '@components/SkipperDashboard/SkipperDashboard';
import React from 'react';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LanguageSwitcher from '@components/ui/LanguageSwitcher';
import DashboardGrid from '@modules/pages/DashboardGrid';
import CreateOrderPage from '@modules/pages/CreateOrderPage';

const App: React.FC = () => {

  return (

    <>
      <LanguageSwitcher />
      <Router>
        <Routes>
          <Route path="/" element={<DashboardGrid />} />
          <Route path="/create order" element={<CreateOrderPage />} />
          <Route path="/dashboard" element={<SkipperDashboard language='he' />} />
        </Routes>
      </Router>
    </>
  );
};

export default App;

