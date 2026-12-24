import axios from 'axios';

const portalApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4100/api',
  headers: { 'Content-Type': 'application/json' },
});

export default portalApi;
