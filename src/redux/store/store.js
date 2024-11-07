import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../slice/userSlice";
import creditorReducer from "../slice/creditorDataSlice";
import storage from "redux-persist/lib/storage";
import { persistReducer, persistStore } from "redux-persist";

const userPersistConfig = {
  key: "user",
  storage,
};

const creditorPersistConfig = {
  key: "creditors",
  storage,
};

const persistedUserReducer = persistReducer(userPersistConfig, userReducer);
const persistedCreditorReducer = persistReducer(
  creditorPersistConfig,
  creditorReducer
);

export const store = configureStore({
  reducer: {
    user: persistedUserReducer,
    creditors: persistedCreditorReducer,
  },
});

export const persistor = persistStore(store);
