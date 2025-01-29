import React from 'react';

const PredictionResult = ({ delayChance, confidence }) => {
    return (
        <div className="prediction-result">
            <h2>Prediction Result</h2>
            <p>Delay Chance: {delayChance * 100}%</p>
            <p>Confidence: {confidence * 100}%</p>
        </div>
    );
};

export default PredictionResult;