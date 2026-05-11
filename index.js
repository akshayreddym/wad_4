<!DOCTYPE html>

<html>

<head>

  <title>Weather Application</title>

  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

</head>

<body>

  <h1>Weather Application</h1>

  <input
    type="text"
    id="city"
    placeholder="Enter City"
  />

  <button onclick="fetchWeather()">
    Get Weather
  </button>

  <h2 id="temp"></h2>

  <h2 id="wind"></h2>

  <canvas id="weatherChart"></canvas>

  <script src="script.js"></script>

</body>

</html>