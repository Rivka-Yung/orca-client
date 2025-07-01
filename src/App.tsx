import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CreateOrderPage from '@modules/pages/CreateOrderPage';
import LanguageSwitcher from '@components/ui/LanguageSwitcher';

const App: React.FC = () => {
  return (
    <div>
      {/* <Router>
        <Routes>
         
          <Route path="/create-order" element={<CreateOrderPage />} />
        </Routes>
      </Router>
     */}
      <LanguageSwitcher />
      <CreateOrderPage />
    </div>
  );
};

export default App;