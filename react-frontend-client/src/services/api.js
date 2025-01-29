import axios from 'axios';

export const API_BASE_URL = 'https://solid-tribble-qrwqj79jj763gjx-8000.app.github.dev'; // Updated URL

export const predictByDateAndAirport = async (data) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/predict_by_day_airport`, data);
        return response.data;
    } catch (error) {
        console.error('Error predicting by date and airport:', error);
        throw error;
    }
};

export const predictByFullDetails = async (data) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/predict`, data);
        return response.data;
    } catch (error) {
        console.error('Error predicting by full details:', error);
        throw error;
    }
};