import axios from 'axios';

const BASE_URL = 'http://localhost:4000';

export const fetchProducts = async () => {
  const { data } = await axios.get(`${BASE_URL}/products`, {
    withCredentials: true
  });
  return data;
};
