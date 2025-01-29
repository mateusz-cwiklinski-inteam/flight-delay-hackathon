import React, { useState, useEffect } from 'react';
import { predictByDateAndAirport, predictByFullDetails } from '../services/api';
import { API_BASE_URL } from '../services/api';

const PredictionForm = () => {
    const [dayOfWeek, setDayOfWeek] = useState('');
    const [airportId, setAirportId] = useState('');
    const [prediction, setPrediction] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [airportList, setAirportList] = useState([]);

    useEffect(() => {
        const fetchAirports = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/airports`);
                const data = await response.json();
                setAirportList(data);
            } catch (err) {
                setError('Error fetching airports');
            }
        };
        fetchAirports();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await predictByDateAndAirport({ dayofweek: dayOfWeek, airport_id: airportId });
            setPrediction(response);
        } catch (err) {
            setError('Error fetching prediction');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Day of Week:</label>
                    <select
                        value={dayOfWeek}
                        onChange={(e) => setDayOfWeek(e.target.value)}
                        required
                    >
                        <option value="">Select a day</option>
                        <option value="1">Monday</option>
                        <option value="2">Tuesday</option>
                        <option value="3">Wednesday</option>
                        <option value="4">Thursday</option>
                        <option value="5">Friday</option>
                        <option value="6">Saturday</option>
                        <option value="7">Sunday</option>
                    </select>
                </div>
                <div>
                    <label>Airport:</label>
                    <select
                        value={airportId}
                        onChange={(e) => setAirportId(e.target.value)}
                        required
                    >
                        <option value="">Select an airport</option>
                        {airportList.map((airport) => (
                            <option key={airport.AirportID} value={airport.AirportID}>
                                {airport.AirportName}
                            </option>
                        ))}
                    </select>
                </div>
                <button type="submit" disabled={loading}>
                    {loading ? 'Loading...' : 'Predict'}
                </button>
            </form>
            {error && <p>{error}</p>}
            {prediction && (
                <div>
                    <h3>Prediction Result</h3>
                    <p>Delay Chance: {prediction.delay_chance}</p>
                    <p>Confidence: {prediction.confidence}</p>
                </div>
            )}
        </div>
    );
};

export default PredictionForm;