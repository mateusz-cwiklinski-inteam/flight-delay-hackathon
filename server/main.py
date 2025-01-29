# main.py
from fastapi import FastAPI
from pydantic import BaseModel
import pandas as pd
import joblib
from fastapi.middleware.cors import CORSMiddleware

# Load the model
model = joblib.load('../data/flight_delay_model.pkl')

# Load the dataset to get airport IDs
df = pd.read_csv('../data/airports.csv')
airport_dict = df[['AirportName', 'AirportID']].drop_duplicates().set_index('AirportName').to_dict()['AirportID']

# Initialize FastAPI
app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["Content-Type, Authorization"],
)
# Define the request body
class PredictionRequest(BaseModel):
    year: int
    month: int
    dayofmonth: int
    dayofweek: int
    carrier: str
    origin_airport_name: str
    dest_airport_id: int
    crs_dep_time: int

class PredictionResponse(BaseModel):
    delay_chance: float
    confidence: float

@app.post("/predict", response_model=PredictionResponse)
def predict_delay(request: PredictionRequest):
    # Prepare input data for the model
    input_data = pd.DataFrame({
        'Year': [request.year],
        'Month': [request.month],
        'DayofMonth': [request.dayofmonth],
        'DayOfWeek': [request.dayofweek],
        'Carrier': [request.carrier],
        'OriginAirportID': [airport_dict[request.origin_airport_name]],
        'DestAirportID': [request.dest_airport_id],
        'CRSDepTime': [request.crs_dep_time]
    })

    # Convert categorical data to numeric
    input_data = pd.get_dummies(input_data, columns=['Carrier'])

    # Ensure all carrier columns are present
    for carrier in model.classes_:
        if f'Carrier_{carrier}' not in input_data.columns:
            input_data[f'Carrier_{carrier}'] = 0

    # Reorder columns to match the training data
    input_data = input_data.reindex(columns=model.feature_names_in_, fill_value=0)

    # Get prediction probabilities
    prediction = model.predict_proba(input_data)[0]
    
    # Return the delay chance and confidence
    return PredictionResponse(delay_chance=prediction[1], confidence=max(prediction))

class DayOfWeekAirportRequest(BaseModel):
    dayofweek: int
    airport_id: int

@app.post("/predict_by_day_airport", response_model=PredictionResponse)
def predict_by_day_airport(request: DayOfWeekAirportRequest):
    # Prepare input data for the model with default values for missing features
    input_data = pd.DataFrame({
        'DayOfWeek': [request.dayofweek],
        'DestAirportID': [request.airport_id],
        'CRSDepTime': [0],  # Default value
        'Carrier': ['']  # Default value
    })

    # Convert categorical data to numeric
    input_data = pd.get_dummies(input_data, columns=['Carrier'])

    # Ensure all carrier columns are present
    for carrier in model.classes_:
        if f'Carrier_{carrier}' not in input_data.columns:
            input_data[f'Carrier_{carrier}'] = 0

    # Reorder columns to match the training data
    input_data = input_data.reindex(columns=model.feature_names_in_, fill_value=0)

    # Get prediction probabilities
    prediction = model.predict_proba(input_data)[0]
    
    # Return the delay chance and confidence
    return PredictionResponse(delay_chance=prediction[1], confidence=max(prediction))

@app.get("/airports")
def get_airports():
    # Load airports from csv file
    airports = pd.read_csv('../data/airports.csv')
    # Sort by airport name
    airports = airports.sort_values(by='AirportName')
    # Convert to list of dictionaries
    airports_list = airports.to_dict(orient='records')
    return airports_list