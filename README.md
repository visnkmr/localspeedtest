# OpenSpeedTest Clone

A simple network speed testing application that measures download speed, upload speed, and ping latency between the client browser and server.

## Features

- **Download Test**: Measures download speed using multiple parallel requests
- **Upload Test**: Measures upload speed by sending test data to the server
- **Ping Test**: Measures network latency with multiple HTTP requests
- **Full Test**: Runs all tests sequentially for comprehensive results
- **Real-time Progress**: Visual progress indicators during tests
- **Modern UI**: Clean, responsive interface with gradient styling

## Network Testing Methodology

### Download Test
- Sends multiple parallel GET requests to `/downloading` endpoint
- Tests with varying data sizes (1MB, 2MB, 4MB) for accurate measurement
- Calculates speed based on data received per second
- Results displayed in Mbps

### Upload Test
- Sends multiple parallel POST requests to `/upload` endpoint
- Tests with varying data sizes (512KB, 1MB, 2MB)
- Measures time to upload data and calculates speed
- Results displayed in Mbps

### Ping Test
- Sends multiple HTTP requests to `/ping` endpoint
- Measures round-trip time for each request
- Calculates average latency
- Results displayed in milliseconds (ms)

## Installation

1. Clone or download the project files
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm start
   ```

4. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## API Endpoints

- `GET /` - Serves the HTML frontend
- `GET /downloading?size=<bytes>` - Download test endpoint
- `POST /upload` - Upload test endpoint
- `GET /ping` - Ping test endpoint
- `GET /health` - Health check endpoint

## Usage

1. Open the application in your web browser
2. Click individual test buttons to run specific tests:
   - **Download Test** - Measures download speed
   - **Upload Test** - Measures upload speed
   - **Ping Test** - Measures latency
3. Click **Full Test** to run all tests sequentially
4. View results in the results table below

## Technology Stack

- **Backend**: Node.js with Express.js
- **Frontend**: Vanilla HTML, CSS, and JavaScript
- **Styling**: Modern CSS with gradients and animations

## Browser Compatibility

Works with all modern browsers that support:
- Fetch API
- Performance.now()
- ES6+ JavaScript features

## Development

To run in development mode with auto-restart:
```bash
npm run dev
```

## License

MIT License