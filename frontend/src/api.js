// frontend/src/api.js
import axios from 'axios';

// Ensure this matches your Django URL
const API_URL = 'http://127.0.0.1:8000/api/projects/';

export const fetchProjects = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};