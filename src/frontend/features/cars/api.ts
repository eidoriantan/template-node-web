import axios from 'axios';

export async function getCars (signal?: AbortSignal) {
  const response = await axios.get('/api/cars', { signal });
  return response.data;
}
