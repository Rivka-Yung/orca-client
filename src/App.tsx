import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LanguageSwitcher from "@components/ui/LanguageSwitcher";
import DashboardGrid from "@modules/pages/DashboardGrid";
import CreateOrderPage from "@modules/pages/CreateOrderPage";
import SkipperDashboard from "@components/SkipperDashboard/SkipperDashboard";
import { fetchMetadata } from "./store/slices/metadataSlice";
import { useAppDispatch, useAppSelector } from "./hooks/reduxHooks";
import SailDetails from "@modules/pages/SailDetails";
import Registration from "@modules/pages/RegistrationScreen";
import Login from "@modules/pages/LoginScreen";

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
          <Route path="/create order" element={<CreateOrderPage />} />
          <Route path="/dashboard" element={<SkipperDashboard />} />
          <Route path="/sailDetails" element={<SailDetails />} />
          <Route path="/Register" element={<Registration />} />
          <Route path="/Login" element={<Login />} />
        </Routes>
      </Router>
    </>
  );
};

export default App;
