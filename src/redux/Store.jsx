import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice.jsx";
import {persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER} from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import savingReducer from "./savingSlice.jsx";
import creditReducer from "./creditSlice.jsx";

const persistConfig = {
    key: 'root',
    storage,
};

const persistedUserReducer = persistReducer(persistConfig, userReducer);

export const Store = configureStore({
    reducer: {
        user: persistedUserReducer,
        saving: savingReducer,
        credit: creditReducer,
    },
    middleware: (getDefaultMiddleware) => 
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }),
});

export const persistor = persistStore(Store);