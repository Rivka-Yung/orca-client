import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Registration from "./components/Registration/RegistrationScreen";
import Login from "./components/Auth/LoginScreen";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
          <Route path="/" element={<Navigate to="/Register" replace />} />
          <Route path="/Register" element={<Registration />} />
          <Route path="/Login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;