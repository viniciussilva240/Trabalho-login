import axios from 'axios';

const api = axios.create({
  baseURL: 'https://apiizaeltec.dev.vilhena.ifro.edu.br',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

export default api;
