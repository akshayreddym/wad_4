// ==========================================
// Arrow Function
// ==========================================

const displayMessage = (msg) => {

  console.log(msg);

};

displayMessage("Weather App Started");


// ==========================================
// Callback Function
// ==========================================

function processCity(city, callback) {

  callback(city);

}

processCity("Hyderabad", (city) => {

  console.log("Processing City : " + city);

});


// ==========================================
// Promise Example
// ==========================================

const checkInternet = new Promise(

  (resolve, reject) => {

    let connected = true;

    if (connected)

      resolve("Internet Connected");

    else

      reject("No Internet");

  }

);

checkInternet
  .then((msg) => console.log(msg))
  .catch((err) => console.log(err));


// ==========================================
// Async / Await + Fetch API
// ==========================================

async function fetchWeather() {

  let city =
    document.getElementById("city").value;

  const response = await fetch(

    `https://goweather.herokuapp.com/weather/${city}`

  );

  const data = await response.json();

  document.getElementById("temp")
    .innerHTML =
    "Temperature : " + data.temperature;

  document.getElementById("wind")
    .innerHTML =
    "Wind : " + data.wind;

  createChart();

}


// ==========================================
// Chart.js Graph
// ==========================================

function createChart() {

  const ctx =
    document.getElementById("weatherChart");

  new Chart(ctx, {

    type: "line",

    data: {

      labels: [
        "Morning",
        "Afternoon",
        "Evening",
        "Night"
      ],

      datasets: [

        {
          label: "Temperature",

          data: [22, 28, 25, 20],

          borderWidth: 2
        }

      ]

    }

  });

}