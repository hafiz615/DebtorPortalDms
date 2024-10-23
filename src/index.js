import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter as Router } from "react-router-dom";
import reportWebVitals from "./reportWebVitals";
import { Provider } from "react-redux";
import { store, persistor } from "../src/redux/store/store";
import "./index.css";
import { ToastProvider } from "./toaster/toastContext";
import CustomToaster from "./toaster/customToaster";
import { PersistGate } from "redux-persist/integration/react";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <Router>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ToastProvider>
          <App />
          <CustomToaster />
        </ToastProvider>
      </PersistGate>
    </Provider>
  </Router>
);

reportWebVitals();
