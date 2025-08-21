import React, { useEffect } from 'react';

import { useAppSelector, useAppDispatch } from '../hooks/store';
import { fetchCars } from '../features/cars/slice';

const CarsList: React.FC = () => {
  const carsLoading = useAppSelector((state) => state.cars.loading);
  const cars = useAppSelector((state) => state.cars.cars);
  const dispatch = useAppDispatch();

  useEffect(() => {
    const controller = new AbortController();
    dispatch(fetchCars(undefined, {
      signal: controller.signal
    }));

    return () => controller.abort();
  }, []);

  return (
    <>
      <h3>Cars</h3>
      <ul>
        {cars.map(car => (
          <li key={car.id}>{ car.brand } { car.model }</li>
        ))}
      </ul>

      { carsLoading && <div>Fetching cars...</div> }
    </>
  );
};

export default CarsList;
