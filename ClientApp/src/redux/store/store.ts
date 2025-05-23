import { configureStore, Middleware } from '@reduxjs/toolkit';
import rootReducer from '../reducers';
import { showAlert } from '../subscribers';
import { createSocketMiddleware } from '../middleware';

// Create middleware instances once
const socketMiddleware = createSocketMiddleware();

// Define middleware array with proper typing
const middleware: Middleware[] = [socketMiddleware];

export const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) => 
        getDefaultMiddleware({
            serializableCheck: false,
            immutableCheck: false
        }).concat(middleware),
    devTools: import.meta.env.NODE_ENV !== 'production'
});

store.subscribe(() => showAlert(store));