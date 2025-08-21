import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { getCars } from './api';
import type { Car } from '../../../shared/types';

interface CarsState {
  loading: boolean;
  cars: Car[];
}

const initialState: CarsState = {
  loading: false,
  cars: []
};

export const fetchCars = createAsyncThunk<Car[], void>('cars/fetchCars', async (_, { signal, dispatch }) => {
  const cars = await getCars(signal);
  dispatch(setCars(cars));
  return cars;
});

export const carsSlice = createSlice({
  name: 'cars',
  initialState,
  reducers: {
    setCars: (state, action: PayloadAction<Car[]>) => {
      state.cars = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCars.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(fetchCars.fulfilled, (state, action) => {
        state.loading = false;
      });
  }
});

export const { setCars } = carsSlice.actions;

export default carsSlice.reducer;
