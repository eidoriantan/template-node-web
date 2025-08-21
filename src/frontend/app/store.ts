import { configureStore } from '@reduxjs/toolkit';
import carsReducer from '../features/cars/slice';

const store = configureStore({
  reducer: {
    cars: carsReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
