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

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginSignup />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/faq" element={<Faq />} />
      <Route path="/usage" element={<HowToUse />} />
      <Route path="/support" element={<ContactSupport />} />
      <Route path="/contact" element={<ContactExpert />} />
      <Route path="/clearHeadLogin" element={<ClearHeadLogin />} />
      <Route path="/createCase" element={<CreateCaseSteps />} />
      <Route path="/summary" element={<Summary />} />
      <Route path="/agreement" element={<Agreement />} />
    </Routes>
  );
}

export default App;
