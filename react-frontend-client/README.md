# React Frontend Client

This project is a React application that consumes a prediction API to provide users with flight delay predictions based on various input parameters.

## Project Structure

```
react-frontend-client
├── public
│   ├── index.html         # Main HTML file for the React application
│   └── manifest.json      # Metadata for the web application
├── src
│   ├── components
│   │   ├── PredictionForm.js   # Component for user input form
│   │   └── PredictionResult.js  # Component for displaying prediction results
│   ├── services
│   │   └── api.js              # API request handling
│   ├── App.js                  # Main application component
│   ├── index.js                # Entry point for the React application
│   └── styles
│       └── App.css             # CSS styles for the application
├── package.json                # npm configuration file
├── .gitignore                  # Files and directories to ignore by Git
└── README.md                   # Project documentation
```

## Getting Started

To get started with the project, follow these steps:

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd react-frontend-client
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Run the application:**
   ```
   npm start
   ```

   The application will be available at `http://localhost:3000`.

## Usage

- Use the `PredictionForm` component to input the required parameters for the prediction.
- After submitting the form, the `PredictionResult` component will display the prediction results, including the delay chance and confidence.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.