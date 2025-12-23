
import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://192.168.29.198:8080',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  withCredentials: true, 
});
