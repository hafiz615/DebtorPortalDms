import { Route, Routes } from "react-router-dom";

import HomePage from "./pages/homePage";
import LoginSignup from "./pages/loginSignup";
import ClearHeadLogin from "./pages/clearHeadLogin";
import CreateCaseSteps from "./pages/createCaseSteps";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginSignup />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/clearHeadLogin" element={<ClearHeadLogin />} />
      <Route path="/createCase" element={<CreateCaseSteps />} />
    </Routes>
  );
}

export default App;
