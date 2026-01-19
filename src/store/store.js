import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import Cookies from "js-cookie";

// Création d'un storage personnalisé pour les cookies
const cookieStorage = {
  getItem: (key) => {
    const value = Cookies.get(key);
    return Promise.resolve(value);
  },
  setItem: (key, value) => {
    Cookies.set(key, value, {
      expires: 7,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });
    return Promise.resolve(true);
  },
  removeItem: (key) => {
    Cookies.remove(key);
    return Promise.resolve();
  },
};

const initialState = {
  value: {
    token: null,
    firstname: null,
    lastname: null,
    email: null,
  },
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    updateUser: (state, action) => {
      state.value = action.payload;
    },
    resetUser: (state) => {
      state.value = initialState.value;
    },
  },
});

export const { updateUser, resetUser } = userSlice.actions;

const reducers = combineReducers({
  user: userSlice.reducer,
});

// Configuration pour persister dans les cookies
const persistConfig = {
  key: "deciode",
  storage: cookieStorage,
};

// Configuration du store Redux
export const store = configureStore({
  reducer: persistReducer(persistConfig, reducers),
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
});

export const persistor = persistStore(store);
