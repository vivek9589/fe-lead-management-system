
import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://10.243.191.48:8080',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  withCredentials: true, 
});
