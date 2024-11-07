import { Route, Routes } from "react-router-dom";

import HomePage from "./pages/homePage";
import LoginSignup from "./pages/loginSignup";
import ClearHeadLogin from "./pages/clearHeadLogin";
import CreateCaseSteps from "./pages/createCaseSteps";
import Faq from "./pages/faq";
import HowToUse from "./pages/howToUse";
import ContactSupport from "./pages/contactSupport";
import ContactExpert from "./pages/contactExpert";
import Summary from "./pages/summary";
import Agreement from "./screens/agreement";
import PrivateRoute from "./config/privateRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginSignup />} />
      <Route
        path="/home"
        element={
          <PrivateRoute>
            <HomePage />
          </PrivateRoute>
        }
      />
      <Route
        path="/faq"
        element={
          <PrivateRoute>
            <Faq />
          </PrivateRoute>
        }
      />
      <Route
        path="/usage"
        element={
          <PrivateRoute>
            <HowToUse />
          </PrivateRoute>
        }
      />
      <Route
        path="/support"
        element={
          <PrivateRoute>
            <ContactSupport />
          </PrivateRoute>
        }
      />
      <Route
        path="/contact"
        element={
          <PrivateRoute>
            <ContactExpert />
          </PrivateRoute>
        }
      />
      <Route
        path="/clearHeadLogin"
        element={
          <PrivateRoute>
            <ClearHeadLogin />
          </PrivateRoute>
        }
      />
      <Route
        path="/createCase"
        element={
          <PrivateRoute>
            <CreateCaseSteps />
          </PrivateRoute>
        }
      />
      <Route
        path="/summary/:id"
        element={
          <PrivateRoute>
            <Summary />
          </PrivateRoute>
        }
      />
      <Route
        path="/agreement"
        element={
          <PrivateRoute>
            <Agreement />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;
