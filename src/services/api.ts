
import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://192.168.68.111:8080',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  withCredentials: true, 
});
