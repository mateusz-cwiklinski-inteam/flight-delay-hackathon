import React, { useState } from 'react';
import PredictionForm from './components/PredictionForm';
import PredictionResult from './components/PredictionResult';
import { predictByFullDetails } from './services/api';

function App() {
    const [prediction, setPrediction] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handlePrediction = async (formData) => {
        setLoading(true);
        setError(null);
        try {
            const result = await predictByFullDetails(formData);
            setPrediction(result);
        } catch (err) {
            setError('Error fetching prediction');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="App">
            <h1>Flight Delay Prediction</h1>
            <PredictionForm onSubmit={handlePrediction} />
            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}
            {prediction && <PredictionResult prediction={prediction} />}
        </div>
    );
}

export default App;