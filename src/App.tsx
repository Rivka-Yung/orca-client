import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CreateOrderPage from '@modules/pages/CreateOrderPage';


const App: React.FC = () => {
  return (
    <div>
      {/* <Router>
        <Routes>
         
          <Route path="/create-order" element={<CreateOrderPage />} />
        </Routes>
      </Router>
     */}

     <CreateOrderPage />
    </div>
  );
};

export default App;