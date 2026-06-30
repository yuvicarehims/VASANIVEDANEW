// src/services/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api', // Your future Java Spring Boot base URL
  timeout: 5000, // Terminate request if server takes longer than 5 seconds
  headers: {
    'Content-Type': 'application/json'
  }
});

export default api;