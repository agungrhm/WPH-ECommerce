import axios from 'axios';

export const hitAPI = axios.create({
  baseURL: 'https://e-commerce-api-production-26ab.up.railway.app',
  timeout: 10_000,
  // headers: {
  //   'Content-Type': 'application/json',
  // },
});
